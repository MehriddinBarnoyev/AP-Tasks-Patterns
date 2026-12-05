import {Iterator} from "./Iterator";
import {Song} from "./Song";

export interface Collection {
    getIterator(): Iterator<Song>;
}
