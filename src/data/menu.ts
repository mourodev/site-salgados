import type { ImageMetadata } from 'astro'
import bolinhaQueijoImg from '../assets/flavors/bolinha-de-queijo.jpg'
import coxinhaImg from '../assets/flavors/coxinha.jpg'
import croqueteCalabresaImg from '../assets/flavors/croquete-calabresa.jpg'
import enroladinhoSalsichaImg from '../assets/flavors/enroladinho-salsicha.jpg'
import miniPizzaImg from '../assets/flavors/mini-pizza.jpg'
import quibeImg from '../assets/flavors/quibe.jpg'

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
	isIllustrative: boolean
}

export const FLAVORS: readonly FlavorItem[] = [
	{
		id: 'coxinha',
		name: 'Coxinha',
		description: 'Massa leve com frango desfiado bem temperado.',
		badge: 'Mais pedido',
		image: coxinhaImg,
		imageAlt: 'Coxinhas caseiras douradas em prato claro com uma partida ao meio',
		isIllustrative: true
	},
	{
		id: 'quibe',
		name: 'Quibe',
		description: 'Casquinha crocante e tempero caseiro na medida.',
		image: quibeImg,
		imageAlt: 'Quibes fritos caseiros servidos com folhas de hortelã e limão',
		isIllustrative: true
	},
	{
		id: 'bolinha-de-queijo',
		name: 'Bolinha de Queijo',
		description: 'Massa sequinha com recheio de queijo derretido.',
		badge: 'Sucesso nas festas',
		image: bolinhaQueijoImg,
		imageAlt: 'Bolinhas de queijo douradas em prato claro com uma aberta mostrando o queijo',
		isIllustrative: true
	},
	{
		id: 'mini-pizza',
		name: 'Mini Pizza',
		description: 'Molho caseiro, queijo derretido e orégano.',
		image: miniPizzaImg,
		imageAlt: 'Mini pizzas caseiras assadas com queijo derretido e orégano',
		isIllustrative: true
	},
	{
		id: 'croquete-de-calabresa',
		name: 'Croquete de Calabresa',
		description: 'Calabresa cremosa com empanado bem crocante.',
		image: croqueteCalabresaImg,
		imageAlt: 'Croquetes de calabresa empanados e dourados em travessa clara',
		isIllustrative: true
	},
	{
		id: 'enroladinho-de-salsicha',
		name: 'Enroladinho de Salsicha',
		description: 'Clássico de festa dourado na medida certa.',
		image: enroladinhoSalsichaImg,
		imageAlt: 'Enroladinhos de salsicha caseiros dourados em prato claro',
		isIllustrative: true
	}
]
