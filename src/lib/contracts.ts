import type { BigNumberish } from 'ethers';
import { ethers } from 'ethers';
import type { AllowanceBalanceInfo, AssetQueryResponse, BalanceQueryFormatedReturn, chainOracleInfo, FormatedAllowanceBalanceInfo, RawAssetQueryResponse, RawBalanceQueryChainReturn } from './structure';

const assetPriceOracleFragment = [
    // Read-only view functions
    "function getPriceUSD(address token) view returns (uint256)",
    "function getAssetInfo(address assetAddr) view returns (tuple(address token, string name, string symbol, uint8 decimals, uint price))",
    "function getAssetInfos(address[] assetAddrs) view returns (tuple(address token, string name, string symbol, uint8 decimals, uint price)[])",
    "function getBalancesForAddresses(address[] addrs, address[] assets) view returns (tuple(address token, address owner, uint8 decimals, uint balance)[])",
    "function getAllowancesAndBalances(address[] owners, address[] spenders, address[] contracts) view returns (tuple(address owner, address spender, address token, uint allowance, uint balance)[])"
];


const oraclesData: chainOracleInfo[] = [{
    contract: '0xC0206EC9ab9c8c67a0e401690Fe95Cb2838Df326',
    chainId: 56,
    rpc: 'https://bsc-dataseed.bnbchain.org'
},
{
    contract: '0x470d84434fa81543e9530bd1d1092231111cbd44',
    chainId: 1,
    rpc: 'https://ethereum-rpc.publicnode.com'
},
{
    contract: '0x057783D4b063Af0b9281d5BAe55a5A1EfcA968a9',
    chainId: 137,
    rpc: 'https://polygon-bor-rpc.publicnode.com'
}
]


class ChainOracle {
    // oracles: { [chainId: number]: ethers.Contract } = {};
    oracleInfos: chainOracleInfo[]
    constructor(oracleInfos: chainOracleInfo[]) {
        this.oracleInfos = oracleInfos;
        // for (const oracleInfo of oracleInfos) {
        //     const provider = new ethers.JsonRpcProvider(oracleInfo.rpc)
        //     this.oracles[oracleInfo.chainId] = new ethers.Contract(oracleInfo.contract, assetPriceOracleFragment, provider)
        // }
    }

    getOracle(chainId: number) {
        const oracle = this.oracleInfos.filter((info) => {
            if (chainId !== info.chainId) return false
            return true;
        }).map((oracleInfo) => {
            const provider = new ethers.JsonRpcProvider(oracleInfo.rpc)
            return new ethers.Contract(oracleInfo.contract, assetPriceOracleFragment, provider)
        }).pop()

        if (!oracle) throw new Error(JSON.stringify({ message: "unsupported chain", status: 404 }))
        return oracle
    }

    async checkAllowanceAndBalances(chainId: number, owners: string[], spenders: string[], contracts: string[]) {
        try {
            const oracle = this.getOracle(chainId)
            const results: AllowanceBalanceInfo[] = await oracle.getAllowancesAndBalances!(owners, spenders, contracts)
            const formatedResults: FormatedAllowanceBalanceInfo[] = results.map((result) => ({
                spender: result.spender,
                owner: result.owner,
                token: result.token,
                allowance: Number(ethers.formatEther(result.allowance)),
                balance: Number(ethers.formatEther(result.balance)),
            }))
            return formatedResults
        }
        catch (error: any) {
            throw error;
        }
    }

    async getAssetInfos(chainId: number, contracts: string[]) {
        try {
            const oracle = this.getOracle(chainId);
            const results = (await oracle.getAssetInfos(contracts)) as RawAssetQueryResponse[]
            const formatedResults: AssetQueryResponse[] = results.map((a) => {
                return {
                    contractAddr: a.contractAddr,
                    name: a.name,
                    symbol: a.symbol,
                    decimals: ethers.toNumber(a.decimals),
                    price: Number(ethers.formatEther(a.price))
                }
            })
            return formatedResults
        } catch (error: any) {
            throw error;
        }
    }

    async getBalancesForAddresses(chainId: number, addresses: string[], contracts: string[]) {
        try {
            const oracle = this.getOracle(chainId);
            const results: RawBalanceQueryChainReturn[] = await oracle.getBalancesForAddresses(addresses, contracts);
            const formatedResults: BalanceQueryFormatedReturn[] = results.map((result) => ({
                token: result.token,
                owner: result.owner,
                balance: Number(ethers.formatEther(result.balance)),
                decimals: ethers.toNumber(result.decimals),
            }
            ))
            return formatedResults

        }
        catch (e) {
            throw (e)

        }
    }
}




export const oracleIntance = new ChainOracle(oraclesData)







// Bun.serve({
//     port: 6789,
//     development: true,
//     routes: {
//         "/balances": {
//             POST: async (req: Request) => {
//                 const {
//                     addresses,
//                     chain_id,
//                     contracts
//                 } = (await req.json()) as AddressesQuery

//                 try {
//                     const results = await getBalancesForAddresses(chain_id, addresses, contracts)
//                     return Response.json({ result: results })

//                 }
//                 catch (e: any) {
//                     return Response.json({ message: e.message || "error while fetching data" }, { status: e.code || 500 })
//                 }

//             }
//         },
//         "/token-info": {
//             POST: async (req: Request) => {
//                 const data = (await req.json()) as { chain_id: number, contracts: string[] }
//                 const result = await getAssetInfos(data.chain_id, data.contracts)
//                 return Response.json({ result })
//             }
//         },
//         "/check-approval": {
//             POST: async (req: Request) => {
//                 const data = await req.json() as {
//                     chain_id: number,
//                     owners: string[],
//                     spenders: string[],
//                     contracts: string[]
//                 }
//                 const result = await checkAllowanceAndBalances(data.chain_id, data.owners, data.spenders, data.contracts)
//                 return Response.json({ result })
//             }
//         }
//     },
//     fetch(req) {
//         return new Response("Not Found", { status: 404 });
//     }
// })