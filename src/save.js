/**
 * Dynamic blocks render on the server. Returning null keeps the copyright
 * line out of post content so frontend markup can change without invalidating
 * blocks that have already been saved in the new format.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {null} Nothing is saved to post content.
 */
export default function save() {
	return null;
}
