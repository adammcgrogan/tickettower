/**
 * Search landing pages (/learn/<slug>), prerendered from this list. Add an
 * entry and it gets a page, a sitemap line and a footer link. Every claim must
 * be true of Ticket Tower today and checkable; don't state competitor prices
 * or missing features here unless cited (see the seo-page skill).
 */
export type LearnPage = {
	slug: string;
	/** <title> and the visible link text. */
	title: string;
	description: string;
	h1: string;
	intro: string;
	sections: { h2: string; paragraphs?: string[]; bullets?: string[] }[];
	faq: { q: string; a: string }[];
	/** ISO date the content was last checked. */
	updated: string;
};

export const pages: LearnPage[] = [
	{
		slug: 'free-discord-ticket-bot',
		title: 'A free Discord ticket bot with a web dashboard',
		description:
			'Ticket Tower is a free, open source Discord ticket bot: one-click private tickets, transcripts, analytics and replying from a browser, all on the free plan.',
		h1: 'A free Discord ticket bot that does more than open channels',
		intro:
			'Most servers need the same thing from a ticket bot: a member clicks a button, a private space opens for them and your team, and nothing gets lost. Ticket Tower does that on its free plan, and adds a dashboard that shows who is waiting on whom.',
		sections: [
			{
				h2: 'What the free plan includes',
				bullets: [
					'Ticket panels with buttons or a dropdown, designed with a live preview',
					'Private ticket channels or private threads, chosen per ticket type',
					'Transcripts for every ticket, searchable by what was said',
					'Analytics: volume, first response time, resolution time, satisfaction and busiest hours',
					'Replying to tickets from the web dashboard, not only inside Discord',
					'Questions asked before a ticket opens, saved replies and automatic closing of quiet tickets'
				]
			},
			{
				h2: 'Free plan limits',
				paragraphs: [
					'The free plan allows 10 ticket panels, 25 ticket types and 50 saved replies per server. Transcripts are kept for up to 90 days, and ticket panels carry a small "Powered by Ticket Tower" footer. A paid premium plan raises those limits and removes the footer.'
				]
			},
			{
				h2: 'Set it up in a few minutes',
				bullets: [
					'Add the bot to your server',
					'Log in to the dashboard with Discord and pick your server',
					'Answer the quick setup questions and publish your ticket panel'
				]
			},
			{
				h2: 'Open source and self-hostable',
				paragraphs: [
					'Ticket Tower is MIT licensed. You can use the hosted version at tickettower.net or run your own copy from the GitHub repository.'
				]
			}
		],
		faq: [
			{
				q: 'Is Ticket Tower really free?',
				a: 'Yes. The free plan includes transcripts, analytics and replying from the dashboard. A paid premium plan exists for larger servers that need higher limits.'
			},
			{
				q: 'Does it use slash commands or buttons?',
				a: 'Both. Members click a button on your ticket panel, and every ticket action also has a slash command such as /ticket close and /ticket claim.'
			},
			{
				q: 'Where are tickets stored?',
				a: 'Tickets open as private channels or private threads in your server. Messages sent in tickets are saved so transcripts can be shown, and nothing from the rest of your server is stored.'
			}
		],
		updated: '2026-12-03'
	},
	{
		slug: 'ticket-tool-alternative',
		title: 'A Ticket Tool alternative with a dashboard and analytics',
		description:
			'Switching from Ticket Tool to Ticket Tower: what carries over, what is different, and how to move your server without losing tickets in progress.',
		h1: 'Looking for a Ticket Tool alternative?',
		intro:
			'If you already run Ticket Tool and want a dashboard to reply from, analytics on how fast your team answers, or a free plan with transcripts, Ticket Tower is built for that. You can try it without removing anything first.',
		sections: [
			{
				h2: 'What Ticket Tower adds',
				bullets: [
					'A Home page that shows tickets waiting on your team, and tickets waiting on the member',
					'Replying to tickets from the web dashboard',
					'Analytics with first response and resolution times, satisfaction and a busiest-times heatmap',
					'Transcripts you can search by message text',
					'A setup check that finds missing permissions before members hit them',
					'Dashboard access by role: viewer, support or admin'
				]
			},
			{
				h2: 'How to switch without breaking anything',
				bullets: [
					'Add Ticket Tower alongside your current ticket bot',
					'Create your ticket types and publish a new ticket panel in a separate channel, or in the same one',
					'Let tickets already open in the old bot finish',
					'When they are done, delete the old panel and remove the old bot'
				]
			},
			{
				h2: 'Compare before you move',
				paragraphs: [
					"Check each bot's own pricing and feature pages, because plans change. Ticket Tower's free plan limits are 10 panels, 25 ticket types, 50 saved replies and transcripts kept for 90 days."
				]
			}
		],
		faq: [
			{
				q: 'Can I run both bots at the same time?',
				a: 'Yes. Each bot has its own panel and its own tickets, so you can switch gradually.'
			},
			{
				q: 'Do my old tickets move over?',
				a: 'No. Tickets already open stay in the old bot until they are closed. Ticket Tower starts fresh with new tickets.'
			},
			{
				q: 'Is Ticket Tower affiliated with Ticket Tool?',
				a: 'No. Ticket Tower is an independent project, and Ticket Tool is a separate bot.'
			}
		],
		updated: '2026-12-03'
	}
];
