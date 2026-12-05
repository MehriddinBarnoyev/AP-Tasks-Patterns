import {Collection} from "./Collection";
import {Iterator} from "./Iterator";
import {Song} from "./Song";
import {SongIterator} from "./SongIterator";

export class Playlist implements Collection {
    private songs: Song[] = [];

    addSong(song: Song): void {
        this.songs.push(song);
    }

    getIterator(): Iterator<Song> {
        return new SongIterator(this.songs);
    }
}
