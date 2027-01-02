/** Lower case, without accents, and with every kind of punctuation read as a space ("Students’ Senate" matches "students senate"). */
export const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/['’]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
