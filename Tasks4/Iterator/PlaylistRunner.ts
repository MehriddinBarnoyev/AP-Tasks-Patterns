import {Playlist} from "./Playlist";
import {Song} from "./Song";

export class PlaylistRunner {
    static main(): void {
        const playlist = new Playlist();

        playlist.addSong(new Song("Shape of You", "Ed Sheeran", "3:53"));
        playlist.addSong(new Song("Blinding Lights", "The Weeknd", "3:20"));
        playlist.addSong(new Song("Levitating", "Dua Lipa", "3:23"));
        playlist.addSong(new Song("Believer", "Imagine Dragons", "3:24"));
        playlist.addSong(new Song("Uptown Funk", "Mark Ronson", "4:30"));

        const iterator = playlist.getIterator();

        while (iterator.hasNext()) {
            const song = iterator.next();
            console.log(`${song.title} - ${song.artist} (${song.duration})`);
        }
    }
}

PlaylistRunner.main()
