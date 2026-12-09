import type { ImageMetadata } from 'astro'
import bolinhaImg from '../assets/bolinha.png'
import heroImg from '../assets/hero.png'

export type PreparationType = 'frito' | 'congelado'
export type QuantityOption = 25 | 50 | 100

export const QUANTITY_OPTIONS: readonly QuantityOption[] = [25, 50, 100]

export const PREPARATION_LABELS: Record<PreparationType, string> = {
	frito: 'Fritos na hora',
	congelado: 'Congelados'
}

export const PRICES: Record<PreparationType, Record<QuantityOption, number>> = {
	frito: {
		25: 15,
		50: 25,
		100: 45
	},
	congelado: {
		25: 10,
		50: 20,
		100: 40
	}
}

export function formatBRL(value: number): string {
	return `R$ ${value.toFixed(2).replace('.', ',')}`
}

export interface FlavorItem {
	id: string
	name: string
	description: string
	badge?: string
	image: ImageMetadata
	imageAlt: string
	/** Indica quando a foto ainda usa a bandeja geral enquanto aguarda foto individual do sabor */
	photoPending: boolean
}

// [CONFIRMAR: Mini Pastel, Bolinho de Aipim e Mini Churros entram no cardápio?]
export const FLAVORS: readonly FlavorItem[] = [
	{
		id: 'coxinha',
		name: 'Coxinha',
		description: 'Massa leve e dourada com recheio bem temperado de frango desfiado.',
		badge: 'Mais pedido',
		image: heroImg,
		imageAlt: 'Bandeja com coxinhas douradas, quibes e bolinhas de queijo',
		photoPending: true // [CONFIRMAR: foto individual de Coxinha]
	},
	{
		id: 'quibe',
		name: 'Quibe',
		description: 'Casquinha crocante por fora, macio por dentro e tempero caseiro na medida.',
		image: heroImg,
		imageAlt: 'Bandeja com quibes fritos, coxinhas e bolinhas de queijo',
		photoPending: true // [CONFIRMAR: foto individual de Quibe]
	},
	{
		id: 'bolinha-de-queijo',
		name: 'Bolinha de Queijo',
		description: 'Massa sequinha e recheio de queijo derretido que agrada em qualquer mesa.',
		badge: 'Sucesso nas festas',
		image: bolinhaImg,
		imageAlt: 'Prato com bolinhas de queijo douradas empilhadas',
		photoPending: false
	},
	{
		id: 'mini-pizza',
		name: 'Mini Pizza',
		description: 'Massa macia assada com molho caseiro, queijo e aquele cheirinho de festa.',
		image: heroImg,
		imageAlt: 'Salgadinhos variados da Drica prontos para servir',
		photoPending: true // [CONFIRMAR: foto individual de Mini Pizza]
	},
	{
		id: 'croquete-de-calabresa',
		name: 'Croquete de Calabresa',
		description: 'Sabor marcante de calabresa em massa cremosa e empanado bem crocante.',
		image: heroImg,
		imageAlt: 'Bandeja de salgadinhos caseiros fritos na hora',
		photoPending: true // [CONFIRMAR: foto individual de Croquete de Calabresa]
	},
	{
		id: 'enroladinho-de-salsicha',
		name: 'Enroladinho de Salsicha',
		description: 'Clássico de aniversário, bem enroladinho e dourado na medida certa.',
		image: heroImg,
		imageAlt: 'Salgadinhos variados caseiros prontos para encomenda',
		photoPending: true // [CONFIRMAR: foto individual de Enroladinho de Salsicha]
	}
]
