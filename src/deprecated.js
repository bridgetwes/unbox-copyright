/**
 * WordPress dependencies
 */
import { useBlockProps, RichText } from '@wordpress/block-editor';

/**
 * Internal dependencies
 */
import { isCopyrightEmpty } from './copyright-text';

/**
 * Previous saves stored the copyright line as HTML. Keep those definitions so
 * existing footer templates and other saved content continue to parse, then
 * migrate the text into the `input` attribute used by the dynamic block.
 */
const legacyAttributes = {
	input: {
		type: 'string',
		source: 'html',
		selector: 'p',
	},
};

/**
 * Move the HTML-sourced copyright line onto the comment attribute.
 *
 * Empty saved paragraphs were unedited blocks in the old editor, which always
 * restored the default. Drop the empty value so the default can apply again.
 *
 * @param {Object} attributes Attributes parsed from the deprecated save.
 * @return {Object} Attributes for the current block.
 */
function migrateInput( attributes ) {
	const migrated = { ...attributes };

	if ( isCopyrightEmpty( migrated.input ) ) {
		delete migrated.input;
		return migrated;
	}

	return migrated;
}

const deprecated = [
	{
		attributes: legacyAttributes,
		migrate: migrateInput,
		save( { attributes } ) {
			const blockProps = useBlockProps.save();

			return (
				<RichText.Content
					{ ...blockProps }
					tagName="p"
					value={ attributes.input }
				/>
			);
		},
	},
	{
		attributes: legacyAttributes,
		migrate: migrateInput,
		save( { attributes } ) {
			const blockProps = useBlockProps.save();

			return (
				<div { ...blockProps }>
					<RichText.Content
						tagName="p"
						value={ attributes.input }
					/>
				</div>
			);
		},
	},
];

export default deprecated;
