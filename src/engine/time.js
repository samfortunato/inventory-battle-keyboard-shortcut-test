export class Time {
	static #state = {
		previousTime: 0,
		currentTime: 0,
		deltaTime: 0,
	};

	/** The change in time from the previous frame to the start of this current one. */
	static get deltaTime() {
		return this.#state.deltaTime;
	}

	static update() {
		this.#state.currentTime = performance.now();
		this.#state.deltaTime = (this.#state.currentTime - this.#state.previousTime) / 1000;
		this.#state.previousTime = this.#state.currentTime;
	}
}
