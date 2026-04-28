/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

export const TRACKS: Track[] = [
  {
    id: "1",
    title: "Cyber Pulse",
    artist: "SynthWave AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "/neon_track_art_1.png",
  },
  {
    id: "2",
    title: "Neon Nights",
    artist: "Lo-Fi Bot",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "/neon_track_art_2.png",
  },
  {
    id: "3",
    title: "Deep Slither",
    artist: "House Machine",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "/neon_track_art_3.png",
  },
];
