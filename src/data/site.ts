export const SITE = {
	name: 'Salgadinhos da Drica',
	tagline: 'Salgadinhos caseiros · Santa Cruz, RJ',
	url: 'https://site-salgados.vercel.app',
	whatsappNumber: '5521965929920',
	phoneRaw: '+5521965929920',
	phoneDisplay: '+55 (21) 96592-9920',
	email: 'contato@salgadinhosdadrica.com',
	address: 'Conjunto Guandu Velho, João 23, Santa Cruz, RJ',
	instagramHandle: '@salgadinhos.dadrica',
	instagramUrl: 'https://www.instagram.com/salgadinhos.dadrica/',
	serviceInfo: {
		paymentAndDelivery: 'Pagamento e entrega combinados no WhatsApp',
		hours: 'Atendimento por encomenda com horários combinados no WhatsApp',
		leadTime: 'Combine a data e o horário da sua encomenda pelo WhatsApp',
		delivery: 'Retirada em Santa Cruz ou entrega combinada no atendimento',
		minimumAndDeposit: 'Condições de reserva informadas na hora do pedido'
	}
} as const

export const NAV_LINKS = [
	{ label: 'Cardápio', href: '#cardapio' },
	{ label: 'Como pedir', href: '#como-pedir' },
	{ label: 'Sobre', href: '#sobre' },
	{ label: 'Avaliações', href: '#avaliacoes' },
	{ label: 'Contato', href: '#contato' }
] as const

export interface OrderMessageInput {
	flavor: string
	typeLabel: string
	quantity: number
	priceFormatted: string
}

export function buildWhatsAppUrl(message: string): string {
	return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildOrderMessage({
	flavor,
	typeLabel,
	quantity,
	priceFormatted
}: OrderMessageInput): string {
	return `Oi, Drica! Quero pedir ${quantity} unidades de ${flavor} (${typeLabel}) - ${priceFormatted}.`
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
	'Oi, Drica! Quero fazer uma encomenda de salgadinhos.'
)
