import { oracleIntance } from '$lib/contracts.js'
import { json } from '@sveltejs/kit'

export const POST = async ({ request }) => {
    const data = await request.json() as {
        chain_id: number,
        owners: string[],
        contracts: string[]
    }
    const result = await oracleIntance.getBalancesForAddresses(data.chain_id, data.owners, data.contracts)
    return json({ result })
}