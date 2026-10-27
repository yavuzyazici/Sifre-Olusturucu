<script lang="ts">
	import { LOWER, NUMBERS, SPECIAL, UPPER } from '$lib/password';

	/**
	 * Değerler derleme sırasında aracın kendi karakter havuzlarından
	 * hesaplanır; havuzlar değişirse tablo da kendiliğinden güncellenir.
	 */
	const columns = [
		{ label: 'Yalnızca rakam', pool: NUMBERS.length },
		{ label: 'Küçük harf', pool: LOWER.length },
		{ label: 'Harf + rakam', pool: UPPER.length + LOWER.length + NUMBERS.length },
		{
			label: 'Tüm türler',
			pool: UPPER.length + LOWER.length + NUMBERS.length + SPECIAL.length
		}
	];

	const lengths = [8, 12, 15, 16, 18, 24];

	const formatBits = (length: number, pool: number) =>
		(length * Math.log2(pool)).toLocaleString('tr-TR', {
			minimumFractionDigits: 1,
			maximumFractionDigits: 1
		});
</script>

<div class="px-[100px] max-[1024px]:px-[40px] max-[630px]:px-[20px]">
	<div class="border-bg-primary overflow-x-auto rounded-md border">
		<table class="w-full min-w-[34rem] text-center">
			<caption class="text-text-muted px-4 pt-4 pb-2 text-sm">
				Şifre uzunluğuna ve seçilen karakter türlerine göre entropi (bit)
			</caption>
			<thead>
				<tr class="bg-bg-primary text-text-primary">
					<th scope="col" class="px-4 py-3 font-semibold">Uzunluk</th>
					{#each columns as column (column.label)}
						<th scope="col" class="px-4 py-3 font-semibold">
							{column.label}
							<span class="block text-xs font-normal">({column.pool} karakter)</span>
						</th>
					{/each}
				</tr>
			</thead>
			<tbody>
				{#each lengths as length (length)}
					<tr class="border-bg-primary border-t">
						<th scope="row" class="text-text-primary px-4 py-3 font-semibold">{length}</th>
						{#each columns as column (column.label)}
							<td class="text-text-muted px-4 py-3">{formatBits(length, column.pool)}</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<p class="text-text-muted mt-4 text-sm">
		Entropi = uzunluk × log₂(karakter havuzu); karakterlerin bu araçtaki gibi rastgele ve eşit
		olasılıkla seçildiği varsayılır. Her ek bit, tahmin edilmesi gereken olasılık sayısını iki katına
		çıkarır. Araçtaki güç göstergesi: 40 bitin altı çok zayıf, 40–59 zayıf, 60–79 orta, 80–99 güçlü,
		100 bit ve üzeri çok güçlü.
	</p>
</div>
