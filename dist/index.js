import { concatenation } from "./concatenation.js";
import { test } from "./array-types.js";
const button = document.querySelector("button");
const input = document.querySelector("input");
if (button && input) {
    button.addEventListener("click", () => {
        concatenation(input.value, "hello");
    });
}
console.log(test);
//# sourceMappingURL=index.js.map