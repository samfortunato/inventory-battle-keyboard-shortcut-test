export class Input {
	static #state = {
		/** A live feed of user input. */
		pressedKeys: new Set(),
	};

	static state = {
		/** A snapshot of user input for that frame. */
		pressedKeys: new Set(),
		justPressed: new Set(),
	};

	static init() {
		document.addEventListener('keydown', (evt) => {
			if (!this.#state.pressedKeys.has(evt.code)) {
				this.state.justPressed.add(evt.code);
			}

			this.#state.pressedKeys.add(evt.code);
		});

		document.addEventListener('keyup', (evt) => {
			this.#state.pressedKeys.delete(evt.code);
		});
	}

	static update() {
		this.state.pressedKeys = new Set(this.#state.pressedKeys);

		this.state.justPressed.clear();
	}
}
