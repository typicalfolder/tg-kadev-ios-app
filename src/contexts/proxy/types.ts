export interface Proxy {
    url: string;
    name: string;
    rating: number;
    votes: number;
}

export interface UserInfo {
    ip: string;
    as_name?: string;
    region_name?: string;
    country_name?: string;
}
