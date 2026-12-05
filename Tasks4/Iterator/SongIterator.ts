import {Iterator} from "./Iterator";
import {Song} from "./Song";

export class SongIterator implements Iterator<Song> {
    private index: number = 0;

    constructor(private songs: Song[]) {
    }

    hasNext(): boolean {
        return this.index < this.songs.length;
    }

    next(): Song {
        const song = this.songs[this.index];
        this.index++;
        return song;
    }
}
