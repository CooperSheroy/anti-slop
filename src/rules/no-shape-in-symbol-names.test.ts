import { RuleTester } from "oxlint/plugins-dev";

import { noForbiddenTermInSymbolNamesRule } from "./no-shape-in-symbol-names.ts";

const tester = new RuleTester({ languageOptions: { parserOptions: { lang: "ts" } } });
const error = { messageId: "forbiddenSymbolName" };

tester.run("anti-slop/no-shape-in-symbol-names", noForbiddenTermInSymbolNamesRule, {
	valid: [
		"const schemaFields = UserSchema.shape;",
		"const schemaFields = UserSchema['shape'];",
	],
	invalid: [
		{ code: "const userShape = {};", errors: [error] },
		{ code: "interface UserShape { id: string; }", errors: [error] },
		{ code: "class User { #shapeValue = 1; }", errors: [error] },
	],
});
