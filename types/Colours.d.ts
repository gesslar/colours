/**
 * @file 256 colours for your terminal expressions. Template literal-based
 * ANSI color library.
 *
 * Supports 256-color palette, granular styles, aliases, and clean syntax for
 * terminal output.
 */
/**
 * Template literal function for colorizing terminal output with ANSI escape codes.
 * Processes color codes, styles, aliases, and reset commands in a clean pipeline.
 *
 * @param {Array<string>} strings - Template literal string parts
 * @param {...unknown} values - Template literal interpolated values
 * @returns {string} Formatted string with ANSI escape codes
 * @example
 * c`{F045}Running:{/} {red}${testName}{/}`
 * c`{<BU}Bold underlined{B>} just underlined{/}`
 */
declare function c(strings: Array<string>, ...values: unknown[]): string;
export default c;
declare namespace c {
    var alias: {
        /** @type {Map<string, string>} Storage for alias mappings */
        aliases: Map<string, string>;
        /**
         * Set an alias mapping
         *
         * @param {string} alias - The alias name (e.g., "red")
         * @param {string} replacement - The replacement code (e.g., "{F196}")
         */
        set: (alias: string, replacement: string) => void;
        /**
         * Delete an alias mapping
         *
         * @param {string} alias - The alias name to remove
         */
        del: (alias: string) => void;
    };
}
//# sourceMappingURL=Colours.d.ts.map