export class Input {
	static #state = {
		pressedKeys: new Set(),
	};

	static state = {
		snapshot: new Set(),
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
		this.state.snapshot = new Set(this.#state.pressedKeys);

		this.state.justPressed.clear();
	}
}
