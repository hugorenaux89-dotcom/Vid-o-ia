import { View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { Bouton, Texte } from './composants';
import { SUP, useTheme } from './theme';

const PAGES = [
  ['Tes journées se notent toutes seules', 'Tu donnes ton planning une seule fois. Ensuite, tu changes seulement les jours différents.'],
  ['Tu vois ce que tu gagnes', 'Tes heures, tes heures sup en jaune et ta paie estimée, à tout moment.'],
  ['Tu vérifies ta fiche de paie', 'Recopie ta fiche en fin de mois : Heurio te montre s’il y a un écart.'],
] as const;

function Dessin({ page }: { page: number }) {
  const { c } = useTheme();
  const t = c.heros;
  const clair = c.surHeros;
  const fond = <Rect x={0} y={0} width={320} height={220} rx={28} fill={t} />;
  const coche = (x: number, y: number, e = 1) => <Path d={`M${x} ${y}l${7 * e} ${7 * e} ${12 * e}-${14 * e}`} fill="none" stroke={t} strokeWidth={4 * e} strokeLinecap="round" strokeLinejoin="round" />;
  return (
    <Svg width="100%" height={220} viewBox="0 0 320 220" accessible={false}>
      {fond}
      {page === 0 ? (
        <>
          <Path d="M104 30v18M216 30v18" stroke={clair} strokeWidth={9} strokeLinecap="round" />
          <Rect x={48} y={44} width={224} height={146} rx={18} fill="none" stroke={clair} strokeWidth={5} />
          <Path d="M48 78h224" stroke={clair} strokeWidth={5} />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
            const x = 64 + (i % 5) * 40;
            const y = i < 5 ? 92 : 138;
            const fait = i < 7;
            return <Rect key={i} x={x} y={y} width={32} height={36} rx={8} fill={fait ? clair : 'none'} stroke={clair} strokeWidth={2.5} strokeDasharray={fait ? undefined : '5 5'} />;
          })}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <Path key={i} d={`M${71 + (i % 5) * 40} ${i < 5 ? 111 : 157}l6 6 11-13`} fill="none" stroke={t} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />)}
        </>
      ) : page === 1 ? (
        <>
          <Path d="M44 186h232" stroke={clair} strokeWidth={5} strokeLinecap="round" />
          {[70, 92, 82, 104, 104].map((h, i) => <Rect key={i} x={58 + i * 43} y={180 - h} width={30} height={h} rx={5} fill={clair} />)}
          <Rect x={187} y={48} width={30} height={24} rx={5} fill={SUP} />
          <Rect x={230} y={34} width={30} height={38} rx={5} fill={SUP} />
          <Circle cx={82} cy={58} r={26} fill="none" stroke={clair} strokeWidth={5} />
          <Path d="M92 49a13 13 0 1 0 0 18M65 55h18M65 62h16" fill="none" stroke={clair} strokeWidth={4} strokeLinecap="round" />
        </>
      ) : (
        <>
          <Path d="M92 26h100l36 36v132H92z" fill={clair} stroke={clair} strokeWidth={8} strokeLinejoin="round" />
          <Path d="M110 62h56M110 92h98M110 116h98M110 140h62" stroke={t} strokeWidth={7} strokeLinecap="round" opacity={0.35} />
          <Circle cx={222} cy={164} r={36} fill={clair} stroke={t} strokeWidth={8} />
          {coche(206, 164, 1.7)}
        </>
      )}
    </Svg>
  );
}

/** Trois écrans courts avant les questions. */
export function Presentation({ page, onChange, onFini }: { page: number; onChange: (p: number) => void; onFini: () => void }) {
  const { c } = useTheme();
  const [titre, texte] = PAGES[page];
  const derniere = page === PAGES.length - 1;
  return (
    <>
      <Dessin page={page} />
      <Texte genre="titre">{titre}</Texte>
      <Texte>{texte}</Texte>
      <View accessible accessibilityLabel={`Écran ${page + 1} sur ${PAGES.length}`} style={{ flexDirection: 'row', gap: 8, justifyContent: 'center' }}>
        {PAGES.map((_, i) => <View key={i} style={{ width: i === page ? 28 : 10, height: 10, borderRadius: 5, backgroundColor: i === page ? c.texte : c.trait }} />)}
      </View>
      <Bouton titre={derniere ? 'Commencer' : 'Suivant'} onPress={() => (derniere ? onFini() : onChange(page + 1))} />
      {derniere ? null : <Bouton genre="contour" titre="Passer" onPress={onFini} />}
    </>
  );
}
