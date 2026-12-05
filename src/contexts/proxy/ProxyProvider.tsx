import React, { createContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE } from '@/utils/api';
import type { Proxy, UserInfo } from './types';

const HISTORY_STORAGE_KEY = 'proxy_history';

interface ProxyContextType {
    proxies: Proxy[];
    currentProxy: Proxy | null;
    viewedIndexes: number[];
    history: Proxy[];
    loading: boolean;
    error: string | null;
    isInitialized: boolean;
    lastUpdated: string | null;
    allViewed: boolean;
    userInfo: UserInfo | null;
    userInfoLoading: boolean;
    fetchProxies: () => Promise<void>;
    handleNextProxy: () => void;
    handleRate: (proxy: Proxy, delta: number) => Promise<void>;
    selectProxy: (proxy: Proxy) => void;
    timeLeft: { minutes: number; seconds: number } | null;
}

export const ProxyContext = createContext<ProxyContextType | undefined>(undefined);

export const ProxyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [proxies, setProxies] = useState<Proxy[]>([]);
    const [currentProxy, setCurrentProxy] = useState<Proxy | null>(null);
    const [viewedIndexes, setViewedIndexes] = useState<number[]>([]);
    const [history, setHistory] = useState<Proxy[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isInitialized, setIsInitialized] = useState(false);
    const [lastUpdated, setLastUpdated] = useState<string | null>(null);
    const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
    const [userInfoLoading, setUserInfoLoading] = useState(true);
    const [timeLeft, setTimeLeft] = useState<{ minutes: number; seconds: number } | null>(null);

    // Загружаем сохранённую историю из AsyncStorage при запуске
    useEffect(() => {
        const loadHistory = async () => {
            try {
                const saved = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
                if (saved) {
                    const parsed = JSON.parse(saved);
                    if (Array.isArray(parsed)) {
                        setHistory(parsed);
                    }
                }
            } catch (err) {
                console.warn('Ошибка чтения истории из хранилища:', err);
            }
        };
        loadHistory();
    }, []);

    // Сохраняем историю при каждом её обновлении
    useEffect(() => {
        AsyncStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history)).catch((err) =>
            console.warn('Ошибка сохранения истории:', err)
        );
    }, [history]);

    const fetchUserInfo = useCallback(async () => {
        setUserInfoLoading(true);
        try {
            const response = await fetch(`${API_BASE}/api/myip`);
            if (!response.ok) throw new Error('Ошибка загрузки IP');
            const data = await response.json();
            if (data.status && data.data) {
                const { ip, info } = data.data;
                setUserInfo({
                    ip,
                    ...info,
                });
            } else {
                setUserInfo(null);
            }
        } catch (err) {
            console.error('Ошибка получения IP:', err);
            setUserInfo(null);
        } finally {
            setUserInfoLoading(false);
        }
    }, []);

    const fetchProxies = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`${API_BASE}/api/proxies`);
            if (!response.ok) throw new Error('Ошибка загрузки');
            const json = await response.json();

            let proxyList: Proxy[] = [];
            let updatedAt: string | null = null;

            if (json.status && json.data && typeof json.data === 'object') {
                if (Array.isArray(json.data.data)) {
                    proxyList = json.data.data;
                    updatedAt = json.data.lastUpdated || null;
                }
            }
            if (proxyList.length === 0) {
                if (Array.isArray(json.data)) {
                    proxyList = json.data;
                    updatedAt = json.lastUpdated || null;
                } else if (Array.isArray(json)) {
                    proxyList = json;
                } else if (json.proxies && Array.isArray(json.proxies)) {
                    proxyList = json.proxies;
                    updatedAt = json.lastUpdated || null;
                }
            }

            if (proxyList.length > 0) {
                setProxies(proxyList);
                setLastUpdated(updatedAt || new Date().toISOString());
                const firstProxy = proxyList[0];
                setCurrentProxy(firstProxy);
                setViewedIndexes([0]);
                setHistory((prev) => {
                    const filtered = prev.filter((p) => p.url !== firstProxy.url);
                    return [...filtered, firstProxy];
                });
                setIsInitialized(true);
            } else {
                setProxies([]);
                setCurrentProxy(null);
                setViewedIndexes([]);
                setIsInitialized(true);
            }
        } catch (err: any) {
            setError(err.message || 'Неизвестная ошибка');
        } finally {
            setLoading(false);
        }
    }, []);

    const handleNextProxy = useCallback(() => {
        if (proxies.length === 0) return;
        const nextIndex = viewedIndexes.length;
        if (nextIndex >= proxies.length) return;
        const nextProxy = proxies[nextIndex];
        setCurrentProxy(nextProxy);
        setViewedIndexes((prev) => [...prev, nextIndex]);
        setHistory((prev) => {
            const filtered = prev.filter((p) => p.url !== nextProxy.url);
            return [...filtered, nextProxy];
        });
    }, [proxies, viewedIndexes]);

    const selectProxy = useCallback(
        (proxy: Proxy) => {
            setCurrentProxy(proxy);
            setIsInitialized(true);
            setHistory((prev) => {
                if (!prev.some((p) => p.url === proxy.url)) {
                    return [...prev, proxy];
                }
                return prev;
            });
            const index = proxies.findIndex((p) => p.url === proxy.url);
            if (index !== -1 && !viewedIndexes.includes(index)) {
                setViewedIndexes((prev) => [...prev, index]);
            }
        },
        [proxies, viewedIndexes]
    );

    const handleRate = useCallback(async (proxy: Proxy, delta: number) => {
        if (!proxy) return;
        try {
            const response = await fetch(`${API_BASE}/api/rate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: proxy.url, delta }),
            });
            const json = await response.json();
            if (json.status && json.data && json.data.rating !== undefined && json.data.votes !== undefined) {
                const newRating = json.data.rating;
                const newVotes = json.data.votes;
                setProxies((prev) =>
                    prev.map((p) =>
                        p.url === proxy.url ? { ...p, rating: newRating, votes: newVotes } : p
                    )
                );
                setCurrentProxy((prev) =>
                    prev && prev.url === proxy.url ? { ...prev, rating: newRating, votes: newVotes } : prev
                );
                setHistory((prev) =>
                    prev.map((p) =>
                        p.url === proxy.url ? { ...p, rating: newRating, votes: newVotes } : p
                    )
                );
            }
        } catch (err) {
            console.error('Ошибка голосования:', err);
        }
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            if (lastUpdated) {
                const next = new Date(new Date(lastUpdated).getTime() + 20 * 60 * 1000);
                const now = new Date();
                const diff = next.getTime() - now.getTime();
                if (diff > 0) {
                    const minutes = Math.floor(diff / 60000);
                    const seconds = Math.floor((diff % 60000) / 1000);
                    setTimeLeft({ minutes, seconds });
                } else {
                    setTimeLeft(null);
                }
            } else {
                setTimeLeft(null);
            }
        }, 1000);
        return () => clearInterval(timer);
    }, [lastUpdated]);

    useEffect(() => {
        fetchUserInfo();
    }, [fetchUserInfo]);

    const allViewed = viewedIndexes.length === proxies.length && proxies.length > 0;

    const value: ProxyContextType = {
        proxies,
        currentProxy,
        viewedIndexes,
        history,
        loading,
        error,
        isInitialized,
        lastUpdated,
        allViewed,
        userInfo,
        userInfoLoading,
        fetchProxies,
        handleNextProxy,
        handleRate,
        selectProxy,
        timeLeft,
    };

    return <ProxyContext.Provider value={value}>{children}</ProxyContext.Provider>;
};
