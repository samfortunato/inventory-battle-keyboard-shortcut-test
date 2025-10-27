export class Canvas {
	static impl = document.createElement('canvas');
	static ctx = this.impl.getContext('2d');

	static #state = {
		x: 0,
		y: 0,
		w: 800,
		h: 600,
	};

	static init() {
		this.impl.width = this.#state.w;
		this.impl.height = this.#state.h;

		document.body.append(this.impl);
	}

	static draw() {
		this.ctx?.clearRect(this.#state.x, this.#state.y, this.#state.w, this.#state.h);
	}
}
