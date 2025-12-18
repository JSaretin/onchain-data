import type { BigNumberish } from "ethers";


export interface chainOracleInfo {
    chainId: number;
    rpc: string;
    contract: string;
}

export interface RawBalanceQueryChainReturn {
    token: string;
    owner: string;
    decimals: BigNumberish;
    balance: BigNumberish;
}

export interface BalanceQueryFormatedReturn {
    token: string;
    owner: string;
    decimals: number;
    balance: number;
}


export interface AllowanceBalanceInfo {
    owner: string;
    spender: string;
    token: string;
    allowance: BigNumberish;
    balance: BigNumberish;
}

export interface FormatedAllowanceBalanceInfo {
    owner: string;
    spender: string;
    token: string;
    allowance: number;
    balance: number;
}


export interface RawAssetQueryResponse {
    contractAddr: string;
    name: string;
    symbol: string;
    decimals: BigNumberish;
    price: BigNumberish;
}


export interface AddressesQuery {
    chain_id: number;
    addresses: string[];
    contracts: string[]
}

export interface AssetQuery {
    contracts: string[]
}

export interface AssetQueryResponse {
    contractAddr: string;
    name: string;
    symbol: string;
    decimals: number;
    price: number;
}
