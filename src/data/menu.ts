import type { ImageMetadata } from 'astro'
import bolinhaQueijoImg from '../assets/flavors/bolinha-de-queijo.jpg'
import bolinhoAipimImg from '../assets/flavors/bolinho-de-aipim.jpg'
import coxinhaImg from '../assets/flavors/coxinha.jpg'
import enroladinhoSalsichaImg from '../assets/flavors/enroladinho-salsicha.jpg'
import miniChurrosImg from '../assets/flavors/mini-churros.jpg'
import miniPastelImg from '../assets/flavors/mini-pastel.jpg'
import miniPizzaImg from '../assets/flavors/mini-pizza.jpg'
import queijoAlhoImg from '../assets/flavors/queijo-com-alho.jpg'
import quibeImg from '../assets/flavors/quibe.jpg'
import sortidoImg from '../assets/flavors/sortido.jpg'

export type PreparationType = 'frito' | 'congelado'
export type CategoryId = 'salgadinhos' | 'mini-pastel' | 'mini-churros'

export const PREPARATION_LABELS: Record<PreparationType, string> = {
	frito: 'Fritos na hora',
	congelado: 'Congelados'
}

export function formatBRL(value: number): string {
	return `R$ ${value.toFixed(2).replace('.', ',')}`
}

export interface MenuItem {
	id: string
	name: string
	description: string
	badge?: string
	/** Foto do item; os sabores de mini pastel compartilham a mesma foto. */
	image: ImageMetadata
	imageAlt: string
}

export interface Category {
	id: CategoryId
	label: string
	headline: string
	description: string
	/** Mini churros não tem opção frito/congelado. */
	hasPreparation: boolean
	quantities: readonly number[]
	/** Preço por preparo e quantidade; mini churros repete o preço único nas duas chaves. */
	prices: Record<PreparationType, Record<number, number>>
	items: readonly MenuItem[]
}

export const SALGADINHO_FLAVORS: readonly MenuItem[] = [
	{
		id: 'coxinha',
		name: 'Coxinha',
		description: 'Frango desfiado temperado na hora.',
		badge: 'Mais pedido',
		image: coxinhaImg,
		imageAlt: 'Coxinhas caseiras douradas em prato claro com uma partida ao meio'
	},
	{
		id: 'quibe',
		name: 'Quibe',
		description: 'Carne bem temperada e casquinha crocante.',
		image: quibeImg,
		imageAlt: 'Quibes fritos caseiros servidos com folhas de hortelã e limão'
	},
	{
		id: 'mini-pizza',
		name: 'Mini Pizza',
		description: 'Molho de tomate, queijo derretido e orégano.',
		image: miniPizzaImg,
		imageAlt: 'Mini pizzas caseiras assadas com queijo derretido e orégano'
	},
	{
		id: 'bolinha-de-queijo',
		name: 'Bolinha de Queijo',
		description: 'Queijo derretido por dentro, sequinha por fora.',
		badge: 'Sucesso nas festas',
		image: bolinhaQueijoImg,
		imageAlt: 'Bolinhas de queijo douradas em prato claro com uma aberta mostrando o queijo'
	},
	{
		id: 'queijo-com-alho',
		name: 'Queijo com Alho',
		description: 'Queijo com o toque de alho que todo mundo reconhece.',
		image: queijoAlhoImg,
		imageAlt: 'Bolinhas fritas de queijo com alho douradas, uma aberta com queijo derretido'
	},
	{
		id: 'bolinho-de-aipim',
		name: 'Bolinho de Aipim',
		description: 'Massa de aipim macia, recheio de carne ou calabresa.',
		image: bolinhoAipimImg,
		imageAlt: 'Bolinhos de aipim fritos dourados, um partido mostrando o recheio de carne'
	},
	{
		id: 'enroladinho-de-salsicha',
		name: 'Enroladinho de Salsicha',
		description: 'Salsicha envolvida na massa douradinha.',
		image: enroladinhoSalsichaImg,
		imageAlt: 'Enroladinhos de salsicha caseiros dourados em prato claro'
	}
]

export const SORTIDO_ITEM: MenuItem = {
	id: 'sortido',
	name: 'Sortido',
	description: 'Um mix dos sabores da casa, montado pela Drica.',
	image: sortidoImg,
	imageAlt: 'Travessa sortida de salgadinhos de festa com coxinhas, quibes e bolinhas de queijo'
}

export const CATEGORIES: readonly Category[] = [
	{
		id: 'salgadinhos',
		label: 'Salgadinhos',
		headline: 'Os clássicos da Drica',
		description: 'Sete sabores caseiros, fritos na hora ou congelados para fritar em casa.',
		hasPreparation: true,
		quantities: [25, 50, 100],
		prices: {
			frito: { 25: 20, 50: 30, 100: 50 },
			congelado: { 25: 15, 50: 25, 100: 45 }
		},
		items: [...SALGADINHO_FLAVORS, SORTIDO_ITEM]
	},
	{
		id: 'mini-pastel',
		label: 'Mini Pastel',
		headline: 'Mini pastel crocante',
		description: 'Massa fininha e recheio generoso, em cinco sabores.',
		hasPreparation: true,
		quantities: [50, 100],
		prices: {
			frito: { 50: 30, 100: 50 },
			congelado: { 50: 25, 100: 45 }
		},
		items: [
			{
				id: 'pastel-carne',
				name: 'Carne',
				description: 'Carne moída bem temperada.',
				image: miniPastelImg,
				imageAlt: 'Mini pastéis fritos dourados empilhados em prato, um aberto com queijo derretido'
			},
			{
				id: 'pastel-queijo',
				name: 'Queijo',
				description: 'Queijo derretido do começo ao fim.',
				image: miniPastelImg,
				imageAlt: 'Mini pastéis fritos dourados empilhados em prato, um aberto com queijo derretido'
			},
			{
				id: 'pastel-frango',
				name: 'Frango',
				description: 'Frango desfiado e suculento.',
				image: miniPastelImg,
				imageAlt: 'Mini pastéis fritos dourados empilhados em prato, um aberto com queijo derretido'
			},
			{
				id: 'pastel-pizza',
				name: 'Pizza',
				description: 'Molho, queijo e orégano.',
				image: miniPastelImg,
				imageAlt: 'Mini pastéis fritos dourados empilhados em prato, um aberto com queijo derretido'
			},
			{
				id: 'pastel-queijo-com-alho',
				name: 'Queijo com Alho',
				description: 'O queridinho também em versão pastel.',
				image: miniPastelImg,
				imageAlt: 'Mini pastéis fritos dourados empilhados em prato, um aberto com queijo derretido'
			}
		]
	},
	{
		id: 'mini-churros',
		label: 'Mini Churros',
		headline: 'Mini churros para fechar',
		description: 'Recheio cremoso e açúcar com canela, para adoçar a festa.',
		hasPreparation: false,
		quantities: [20, 50],
		prices: {
			frito: { 20: 15, 50: 25 },
			congelado: { 20: 15, 50: 25 }
		},
		items: [
			{
				id: 'mini-churros',
				name: 'Mini Churros',
				description: 'Recheio cremoso, passados no açúcar com canela.',
				image: miniChurrosImg,
				imageAlt: 'Mini churros dourados com açúcar e canela, um partido com recheio cremoso'
			}
		]
	}
]

export function getCategory(id: CategoryId): Category {
	const category = CATEGORIES.find((item) => item.id === id)
	if (!category) throw new Error(`Categoria desconhecida: ${id}`)
	return category
}
