

import styles from "./page.module.css";
import Player from "./components/player/player";

export default function Home() {
  return (
    <>
      <div className={styles.lines}>
        <Player color='#009999'/>
        <Player color='#ffcc00'/>
        <Player color='#cc33ff'/>
        <Player color='#009999'/>
        <Player color='#ffcc00'/>
      </div>

      <div className={styles.lines}>
        <Player color=' #cc33ff'/>
        <Player color=' #009999'/>
        <Player color=' #ffcc00'/>
        <Player color=' #cc33ff'/>
        <Player color=' #009999'/>
      </div>
         
    </>
  );
}
