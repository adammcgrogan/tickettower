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
	},
	{
		slug: 'how-to-set-up-a-discord-ticket-system',
		title: 'How to set up a ticket system in Discord',
		description:
			'Set up a Discord ticket system in a few minutes: add a ticket bot, create ticket types, post a panel, and decide who sees tickets. A step-by-step guide.',
		h1: 'How to set up a ticket system in Discord',
		intro:
			'A ticket system gives members a private place to talk to your team instead of posting in public channels. Here is how to set one up with Ticket Tower, and what to decide along the way.',
		sections: [
			{
				h2: 'Step by step',
				bullets: [
					'Add the ticket bot to your server and keep the permissions it asks for',
					'Log in to the dashboard with Discord and pick your server',
					'Choose a template for your kind of server (a community, a store or a creator), or start with a single ticket type',
					'Pick which roles handle tickets and which channel the ticket panel goes in',
					'Click Create and publish, then open a ticket yourself to check it works'
				]
			},
			{
				h2: 'Decisions worth making early',
				bullets: [
					'Channels or private threads: channels suit busy servers that want tickets in their own category, threads keep the channel list tidy',
					'Who counts as support staff for each ticket type',
					'Questions to ask before a ticket opens, so staff get the details up front',
					'Whether quiet tickets should close on their own after a reminder'
				]
			},
			{
				h2: 'After it is running',
				paragraphs: [
					'Keep an eye on the dashboard Home page, which shows tickets waiting on your team and tickets waiting on the member. Analytics show how quickly your team answers, and transcripts keep every conversation for later.'
				]
			}
		],
		faq: [
			{
				q: 'How long does setup take?',
				a: 'Usually a few minutes. The quick setup on the Home page asks a handful of questions and publishes your ticket panel.'
			},
			{
				q: 'Do members need to do anything special?',
				a: 'No. They click a button on the ticket panel, or use /ticket open, and a private ticket opens for them and your support team.'
			},
			{
				q: 'What if a permission is missing?',
				a: 'The setup check in the dashboard finds missing permissions and links to the fix, so tickets do not fail when a member clicks.'
			}
		],
		updated: '2026-12-03'
	},
	{
		slug: 'discord-ticket-transcripts',
		title: 'Discord ticket transcripts: save and search every ticket',
		description:
			'How Ticket Tower saves Discord tickets as transcripts you can read like Discord, search by message text, and keep for as long as you choose.',
		h1: 'Discord ticket transcripts you can actually search',
		intro:
			'When a ticket closes, the conversation should not disappear with the channel. Ticket Tower saves every ticket as a transcript your team can open later from the dashboard.',
		sections: [
			{
				h2: 'What a transcript includes',
				bullets: [
					'Every message sent in the ticket, shown in a Discord-style viewer',
					'The answers to any questions asked before the ticket opened',
					'Who opened, claimed and closed the ticket, and the close reason'
				]
			},
			{
				h2: 'Searching old tickets',
				paragraphs: [
					'The ticket inbox searches by what was said, so you can find a refund conversation or a bug report without remembering the ticket number.'
				]
			},
			{
				h2: 'Who can read them and for how long',
				paragraphs: [
					'The member who opened the ticket, the support roles for that ticket type, and your server admins can read a transcript. You choose how long transcripts are kept. On the free plan they are kept for up to 90 days, and premium servers can keep them forever.',
					'Only messages sent in tickets are saved. Nothing from the rest of your server is stored.'
				]
			}
		],
		faq: [
			{
				q: 'Are transcripts included on the free plan?',
				a: 'Yes, with retention of up to 90 days. Premium servers can keep transcripts forever.'
			},
			{
				q: 'Can members see their own transcript?',
				a: 'Yes. The member who opened a ticket can read its transcript, and the dashboard lists their tickets under My tickets.'
			},
			{
				q: 'Does the bot read my whole server?',
				a: 'No. It saves messages from ticket channels and threads only, so transcripts can be shown.'
			}
		],
		updated: '2026-12-03'
	},
	{
		slug: 'discord-ticket-bot-channels-or-threads',
		title: 'Discord tickets: private channels or private threads?',
		description:
			'Should your Discord ticket bot open tickets as channels or private threads? How each works, when to pick which, and how Ticket Tower lets you choose per ticket type.',
		h1: 'Private channels or private threads for Discord tickets?',
		intro:
			'A ticket bot can open each ticket as its own private channel or as a private thread. Both keep the conversation between the member and your team. They differ in how they look in your server and what permissions they need.',
		sections: [
			{
				h2: 'Private channels',
				bullets: [
					'Each ticket gets its own channel, usually inside a ticket category',
					'Good for busy servers that want tickets grouped and easy to scan',
					'Counts toward Discord channel limits while open'
				]
			},
			{
				h2: 'Private threads',
				bullets: [
					'Each ticket is a thread inside one channel, so your channel list stays short',
					'Good for smaller servers or many short conversations',
					'Staff are added to the thread so they see it'
				]
			},
			{
				h2: 'You can mix them',
				paragraphs: [
					'In Ticket Tower the choice is made per ticket type. A billing type can open private channels while general questions use threads.'
				]
			}
		],
		faq: [
			{
				q: 'Can I change my mind later?',
				a: 'Yes. Change a ticket type from channels to threads or back, and new tickets follow the new setting.'
			},
			{
				q: 'Do threads need extra permissions?',
				a: 'The bot needs permission to create private threads. The setup check in the dashboard tells you if it is missing.'
			}
		],
		updated: '2026-12-03'
	},
	{
		slug: 'discord-ticket-analytics',
		title: 'Discord ticket analytics: response time and satisfaction',
		description:
			'See how fast your Discord support team answers: first response time, resolution time, satisfaction ratings, busiest hours and per-staff breakdowns in Ticket Tower.',
		h1: 'Analytics for your Discord support team',
		intro:
			'If you run support in Discord, it helps to know how long members wait and how it went. Ticket Tower tracks both from the tickets themselves, with no extra setup.',
		sections: [
			{
				h2: 'What you can see',
				bullets: [
					'Ticket volume and the backlog over time, compared with the previous period',
					'Median first response time and resolution time',
					'Satisfaction: members rate each ticket from 1 to 5 after it closes',
					'A busiest-times heatmap, so you know when to have staff online',
					'Breakdowns by ticket type and by staff member',
					'How tickets were closed and the most common close reasons'
				]
			},
			{
				h2: 'Why it matters',
				paragraphs: [
					'First response time is the clearest sign of a healthy support channel. The heatmap shows when it slips, and per-type numbers show which topics need a better answer written down.'
				]
			}
		],
		faq: [
			{
				q: 'Are analytics on the free plan?',
				a: 'Yes. Analytics are included on the free plan.'
			},
			{
				q: 'Can members turn the ratings off?',
				a: 'Server admins can turn the rating prompt off or reword it per ticket type.'
			}
		],
		updated: '2026-12-03'
	}
];
