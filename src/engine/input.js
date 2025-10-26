export class Input {
	/** Private state. */
	static #state = {
		/** A live feed of user input. */
		feed: new Set(),
	};

	/** Public state. */
	static state = {
		/**
		 * A snapshot of user input for that frame.
		 *
		 * Taken at the beginning of the frame, and does not change throughout.
		 * */
		snapshot: new Set(),
		/** Keys that were just pressed. */
		immediate: new Set(),
	};

	static init() {
		document.addEventListener('keydown', (evt) => {
			if (!this.#state.feed.has(evt.code)) {
				this.state.immediate.add(evt.code);
			}

			this.#state.feed.add(evt.code);
		});

		document.addEventListener('keyup', (evt) => {
			this.#state.feed.delete(evt.code);
		});
	}

	static update() {
		this.state.snapshot = new Set(this.#state.feed);

		this.state.immediate.clear();
	}
}
