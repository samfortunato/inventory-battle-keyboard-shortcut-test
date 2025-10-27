import { Component } from '../engine/component.js';

export class Transform extends Component {
	static tag = 'transform';

	constructor(x = 0, y = 0) {
		super();

		this.x = x;
		this.y = y;
	}
}
