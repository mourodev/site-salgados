export const SITE = {
	name: 'Salgadinhos da Drica',
	tagline: 'Santa Cruz, RJ · Encomendas pelo WhatsApp',
	url: 'https://site-salgados.vercel.app',
	whatsappNumber: '5521965929920',
	phoneRaw: '+5521965929920',
	phoneDisplay: '+55 (21) 96592-9920',
	email: 'contato@salgadinhosdadrica.com',
	address: 'Conjunto Guandu Velho, João 23, Santa Cruz, RJ',
	instagramHandle: '@salgadinhos.dadrica',
	instagramUrl: 'https://www.instagram.com/salgadinhos.dadrica/',
	serviceInfo: {
		paymentMethods: 'Dinheiro, Pix e cartão',
		paymentAndDelivery: 'Pagamento e entrega combinados no WhatsApp',
		hours: 'Horários combinados direto pelo WhatsApp',
		leadTime: 'Combine o dia e o horário pelo WhatsApp',
		delivery: 'Retirada no Conjunto Guandu Velho ou entrega combinada'
	}
} as const

export const NAV_LINKS = [
	{ label: 'Cardápio', href: '#cardapio' },
	{ label: 'Monte seu cento', href: '#monte-seu-cento' },
	{ label: 'Encomenda de festa', href: '#encomenda-de-festa' },
	{ label: 'Como pedir', href: '#como-pedir' }
] as const

export function buildWhatsAppUrl(message: string): string {
	return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
	'Oi, Drica! Quero fazer uma encomenda de salgadinhos.'
)

/** Resumo do último módulo de pedido usado, consumido pela barra fixa mobile. */
export interface OrderUpdateDetail {
	label: string
	priceLabel: string
	url: string
}

export const ORDER_UPDATE_EVENT = 'drica:order-update'

export function dispatchOrderUpdate(detail: OrderUpdateDetail): void {
	window.dispatchEvent(new CustomEvent<OrderUpdateDetail>(ORDER_UPDATE_EVENT, { detail }))
}
