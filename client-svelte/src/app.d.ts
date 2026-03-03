// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		interface PageState {
			error?: import('$lib/types/api-error').ApiError | Error | Null
		}
		// interface Platform {}
	}
}

export {};
