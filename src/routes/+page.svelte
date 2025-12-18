<script lang="ts">
</script>

<!-- <p>The site allows you to query onchain data</p> -->
<div class="flex flex-col gap-4">
	<div class="rounded-md bg-neutral-800 p-4">
		<div class="w-full rounded-md bg-neutral-400 p-2">
			<p class="font-mono">/api/check-approval</p>
		</div>
		<div class="mt-2">
			<p class="text-sm text-neutral-100">
				this endpoint allows you to query multiple owners, spenders, and contract in on call and it
				will return the check all spenders against all contracts and all owners
			</p>
		</div>

		<div class="p-2">
			<h2>Params</h2>

			<li>chain_id: number</li>
			<li>Owners: string[]</li>
			<li>Spenders: string[]</li>
			<li>Contracts: string[]</li>
		</div>
	</div>

	<div class="rounded-md bg-neutral-800 p-4">
		<div class="w-full rounded-md bg-neutral-400 p-2">
			<p class="font-mono">/api/assets-info</p>
		</div>
		<div class="mt-2">
			<p class="text-sm text-neutral-100">
				this endpoint allows you to query multiple owners, spenders, and contract in on call and it
				will return the check all spenders against all contracts and all owners
			</p>
		</div>

		<div class="p-2">
			<h2>Params</h2>

			<li>chain_id: number</li>
			<li>Owners: string[]</li>
			<li>Spenders: string[]</li>
			<li>Contracts: string[]</li>
		</div>
	</div>

	<div class="rounded-md bg-neutral-800 p-4">
		<div class="w-full rounded-md bg-neutral-400 p-2">
			<p class="font-mono">/api/balances</p>
		</div>
		<div class="mt-2">
			<p class="text-sm text-neutral-100">
				this endpoint allows you to query multiple owners, spenders, and contract in on call and it
				will return the check all spenders against all contracts and all owners
			</p>
		</div>

		<div class="p-2">
			<h2>Params</h2>

			<li>chain_id: number</li>
			<li>Owners: string[]</li>
			<li>Spenders: string[]</li>
			<li>Contracts: string[]</li>
		</div>
	</div>
</div>
