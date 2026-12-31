/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';

/**
 * Default copyright line. Keep this in sync with unbox_copyright_default_text()
 * in unbox-copyright.php and the input attribute default in src/block.json.
 */
export const DEFAULT_COPYRIGHT = __(
	'©[current year] [site title] [tag line]. All rights reserved.',
	'unbox'
);

/**
 * Whether the copyright line has no visible text.
 *
 * @param {string} value Stored copyright line.
 * @return {boolean} True when the value is empty.
 */
export function isCopyrightEmpty( value ) {
	const text = ( value || '' )
		.replace( /<br\s*\/?>/gi, '' )
		.replace( /&nbsp;/gi, '' )
		.replace( /<[^>]*>/g, '' )
		.trim();

	return ! text;
}

/**
 * Value shown in the editor. Unset blocks use the default; a cleared field stays empty.
 *
 * @param {string|undefined} value Stored copyright line.
 * @return {string} Editor value.
 */
export function editorCopyrightValue( value ) {
	if ( typeof value === 'undefined' || value === null ) {
		return DEFAULT_COPYRIGHT;
	}

	return isCopyrightEmpty( value ) ? '' : value;
}

/**
 * Store a cleared field as an empty string so the default does not return.
 *
 * @param {string} value RichText value.
 * @return {string} Attribute value.
 */
export function storedCopyrightValue( value ) {
	return isCopyrightEmpty( value ) ? '' : value;
}
