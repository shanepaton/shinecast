import { errorMessage } from "./errors";

// The one error being shown at the moment. `count` goes up with every error, so the same message twice in a row still
// counts as new and shows again.
export const notice = $state({ message: "", count: 0 });

export function showError(error: unknown) {
    notice.message = errorMessage(error);
    notice.count++;
}

export function clearError() {
    notice.message = "";
}
