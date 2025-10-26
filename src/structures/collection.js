/**
 * @template K, V
 *
 * Represents an iterable collection of items.
 *
 * Use if you need an easily iterable key/pair store to store items.
 *
 * Basically, a map where you just add things by item, and it handles key storage itself. Access is O(1) if you have the item.
 * */
export class Collection {
	/** @type {K} */
	#key;
	/** @type Map<K, V> */
	#collection = new Map();

	/**
	 * @param {K} key The key on each item that should be used to access the value.
	 *
	 * Should be unique for each item, or unique for the type of item if the item is a singleton.
	 *
	 * e.g. A collection of objects with this signature:
	 * ```javascript
	 * { id: Symbol(), /* ...any other properties *\/ }
	 * ```
	 *
	 * So, you would pass `'id'` as the key, so that each object can be accessed via its key.
	 * */
	constructor(key) {
		this.#key = key;
	}

	*[Symbol.iterator]() {
		for (const item of this.#collection.values()) {
			yield item;
		}
	}

	/** @param {V} item */
	add(item) {
		this.#collection.set(item[this.#key], item);
	}

	/** @param {V[]} items */
	set(...items) {
		for (const item of items) {
			this.#collection.set(item[this.#key], item);
		}
	}

	/** @param {V} item */
	delete(item) {
		this.#collection.delete(item[this.#key]);
	}

	/** @param {K} key */
	has(key) {
		return this.#collection.has(key);
	}
}
