import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { BatteryState, useBatteryLevel, useBatteryState, useLowPowerMode } from 'expo-battery';
import { Directory, File, Paths } from 'expo-file-system';
import AsyncStorage from '@react-native-async-storage/async-storage';

const dossierPhotos = new Directory(Paths.document, 'photos');

function lirePhotos() {
  dossierPhotos.create({ idempotent: true, intermediates: true });

  return dossierPhotos
    .list()
    .filter((element) => element instanceof File)
    .sort((a, b) => b.name.localeCompare(a.name))
    .map((fichier) => fichier.uri);
}

function messageErreur(erreur) {
  return erreur instanceof Error ? erreur.message : 'Une erreur inattendue est survenue.';
}

function libelleEtatBatterie(etat) {
  switch (etat) {
    case BatteryState.CHARGING:
      return 'En charge';
    case BatteryState.FULL:
      return 'Chargée';
    case BatteryState.NOT_CHARGING:
      return 'Branchée, sans charge';
    case BatteryState.UNPLUGGED:
      return 'Sur batterie';
    default:
      return 'État inconnu';
  }
}

function Ecran() {
  const [permission, demanderPermission] = useCameraPermissions();
  const cameraRef = useRef(null);
  const [camera, setCamera] = useState('back');
  const [prete, setPrete] = useState(false);
  const [occupe, setOccupe] = useState(false);
  const [photos, setPhotos] = useState([]);
  const niveauBatterie = useBatteryLevel();
  const etatBatterie = useBatteryState();
  const economiseurActif = useLowPowerMode();

  const enCharge =
    etatBatterie === BatteryState.CHARGING || etatBatterie === BatteryState.FULL;
  const modeEco =
    economiseurActif ||
    (niveauBatterie >= 0 && niveauBatterie < 0.2 && !enCharge);
  const niveauConnu = niveauBatterie >= 0;

  useEffect(() => {
    let actif = true;

    Promise.resolve()
      .then(lirePhotos)
      .then((photosInitiales) => {
        if (actif) {
          setPhotos(photosInitiales);
        }
      })
      .catch((erreur) => {
        if (actif) {
          Alert.alert('Erreur de lecture', messageErreur(erreur));
        }
      });

    AsyncStorage.getItem('camera')
      .then((choix) => {
        if (actif && (choix === 'back' || choix === 'front')) {
          setCamera(choix);
        }
      })
      .catch((erreur) => {
        if (actif) {
          Alert.alert('Réglage non chargé', messageErreur(erreur));
        }
      });

    return () => {
      actif = false;
    };
  }, []);

  async function autoriserCamera() {
    try {
      await demanderPermission();
    } catch (erreur) {
      Alert.alert('Permission impossible', messageErreur(erreur));
    }
  }

  async function ouvrirReglages() {
    try {
      await Linking.openSettings();
    } catch (erreur) {
      Alert.alert('Réglages indisponibles', messageErreur(erreur));
    }
  }

  async function changerCamera() {
    const suivante = camera === 'back' ? 'front' : 'back';
    setPrete(false);
    setCamera(suivante);

    try {
      await AsyncStorage.setItem('camera', suivante);
    } catch (erreur) {
      Alert.alert('Réglage non enregistré', messageErreur(erreur));
    }
  }

  async function prendrePhoto() {
    if (!prete || occupe || !cameraRef.current) {
      return;
    }

    setOccupe(true);

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: modeEco ? 0.3 : 0.8,
      });
      const destination = new File(dossierPhotos, `${Date.now()}.jpg`);
      await new File(photo.uri).copy(destination);
      setPhotos(lirePhotos());
    } catch (erreur) {
      Alert.alert('Photo impossible', messageErreur(erreur));
    } finally {
      setOccupe(false);
    }
  }

  function confirmerSuppression(uri) {
    Alert.alert('Supprimer la photo ?', 'Cette action est définitive.', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          try {
            await new File(uri).delete();
            setPhotos(lirePhotos());
          } catch (erreur) {
            Alert.alert('Suppression impossible', messageErreur(erreur));
          }
        },
      },
    ]);
  }

  if (!permission) {
    return (
      <SafeAreaView style={styles.page}>
        <StatusBar style="light" />
        <View style={styles.chargement}>
          <ActivityIndicator color={COLORS.accent} size="large" />
        </View>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={[styles.page, styles.permissionPage]}>
        <StatusBar style="light" />
        <View style={styles.permissionCard}>
          <Text style={styles.marque}>PHOTOÉCO</Text>
          <View style={styles.permissionIcon}>
            <Text style={styles.permissionEmoji}>📷</Text>
          </View>
          <Text style={styles.permissionTitre}>Vos photos, tout simplement.</Text>
          <Text style={styles.permissionDescription}>
            PhotoÉco a besoin d’accéder à votre caméra pour vous permettre de
            prendre et conserver vos photos sur cet appareil.
          </Text>
          <Pressable
            accessibilityRole="button"
            style={styles.boutonPrincipal}
            onPress={permission.canAskAgain ? autoriserCamera : ouvrirReglages}
          >
            <Text style={styles.boutonPrincipalTexte}>
              {permission.canAskAgain ? 'Autoriser la caméra' : 'Ouvrir les réglages'}
            </Text>
          </Pressable>
          {!permission.canAskAgain && (
            <Text style={styles.notePermission}>
              L’accès a été refusé. Activez la caméra dans les réglages de votre
              appareil pour continuer.
            </Text>
          )}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.page}>
      <StatusBar style="light" />
      <View style={styles.entete}>
        <View>
          <Text style={styles.marque}>PHOTOÉCO</Text>
          <Text style={styles.sousTitre}>Capturez l’instant, simplement.</Text>
        </View>
        <View style={styles.batterie}>
          <View style={styles.batterieLigne}>
            <Text style={styles.batterieValeur}>
              {niveauConnu ? `${Math.round(niveauBatterie * 100)} %` : '—'}
            </Text>
            <Text style={styles.batterieIcone}>{enCharge ? '⚡' : '◉'}</Text>
          </View>
          <Text style={styles.batterieEtat}>{libelleEtatBatterie(etatBatterie)}</Text>
        </View>
      </View>

      {modeEco && (
        <View style={styles.bandeauEco}>
          <Text style={styles.bandeauEcoTexte}>
            Mode économie activé · qualité réduite, flash coupé
          </Text>
        </View>
      )}

      <View style={styles.apercu}>
        <CameraView
          key={camera}
          ref={cameraRef}
          style={styles.camera}
          facing={camera}
          flash={modeEco ? 'off' : 'auto'}
          onCameraReady={() => setPrete(true)}
          onMountError={(erreur) => {
            setPrete(false);
            Alert.alert('Caméra indisponible', erreur.message);
          }}
        />
        {!prete && (
          <View style={styles.cameraChargement}>
            <ActivityIndicator color="#FFFFFF" size="large" />
            <Text style={styles.cameraChargementTexte}>Préparation de la caméra…</Text>
          </View>
        )}
      </View>

      <View style={styles.commandes}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Passer à la caméra ${camera === 'back' ? 'avant' : 'arrière'}`}
          style={styles.boutonSecondaire}
          onPress={changerCamera}
        >
          <Text style={styles.boutonSecondaireTexte}>↻  Changer</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Prendre une photo"
          accessibilityState={{ disabled: !prete || occupe }}
          disabled={!prete || occupe}
          style={[styles.boutonPhoto, (!prete || occupe) && styles.boutonDesactive]}
          onPress={prendrePhoto}
        >
          <View style={styles.obturateur}>
            {occupe ? (
              <ActivityIndicator color={COLORS.ink} />
            ) : (
              <View style={styles.obturateurCentre} />
            )}
          </View>
          <Text style={styles.boutonPhotoTexte}>{occupe ? 'Enregistrement…' : 'Photo'}</Text>
        </Pressable>
        <View style={styles.indicateurCamera}>
          <Text style={styles.indicateurCameraTexte}>
            {camera === 'back' ? 'ARRIÈRE' : 'AVANT'}
          </Text>
        </View>
      </View>

      <View style={styles.galerieEntete}>
        <Text style={styles.galerieTitre}>Vos photos</Text>
        <Text style={styles.galerieCompteur}>{photos.length}</Text>
        <Text style={styles.galerieAide}>Appui long pour supprimer</Text>
      </View>
      <FlatList
        horizontal
        data={photos}
        keyExtractor={(uri) => uri}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.galerie}
        ListEmptyComponent={
          <Text style={styles.galerieVide}>Vos photos apparaîtront ici.</Text>
        }
        renderItem={({ item, index }) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Photo ${index + 1}, maintenir pour supprimer`}
            onLongPress={() => confirmerSuppression(item)}
            style={styles.vignetteCadre}
          >
            <Image source={{ uri: item }} style={styles.vignette} />
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Ecran />
    </SafeAreaProvider>
  );
}

const COLORS = {
  background: '#0B1512',
  surface: '#14211C',
  surfaceRaised: '#1C2C25',
  accent: '#B9F27C',
  ink: '#101810',
  text: '#F2F6F1',
  muted: '#A2B0A6',
  warning: '#F3CB79',
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  chargement: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  permissionPage: {
    justifyContent: 'center',
    padding: 24,
  },
  permissionCard: {
    alignItems: 'center',
  },
  marque: {
    color: COLORS.accent,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2.4,
  },
  permissionIcon: {
    width: 88,
    height: 88,
    marginTop: 44,
    marginBottom: 28,
    borderRadius: 28,
    backgroundColor: COLORS.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  permissionEmoji: {
    fontSize: 38,
  },
  permissionTitre: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
  },
  permissionDescription: {
    maxWidth: 340,
    marginTop: 12,
    marginBottom: 28,
    color: COLORS.muted,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  boutonPrincipal: {
    minHeight: 54,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: COLORS.accent,
  },
  boutonPrincipalTexte: {
    color: COLORS.ink,
    fontSize: 16,
    fontWeight: '700',
  },
  notePermission: {
    marginTop: 16,
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
  },
  entete: {
    minHeight: 80,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sousTitre: {
    marginTop: 5,
    color: COLORS.muted,
    fontSize: 12,
  },
  batterie: {
    minWidth: 92,
    alignItems: 'flex-end',
  },
  batterieLigne: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  batterieValeur: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '700',
  },
  batterieIcone: {
    color: COLORS.accent,
    fontSize: 17,
  },
  batterieEtat: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 11,
  },
  bandeauEco: {
    marginHorizontal: 16,
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: '#3A3020',
  },
  bandeauEcoTexte: {
    color: COLORS.warning,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  apercu: {
    flex: 1,
    minHeight: 180,
    overflow: 'hidden',
    marginHorizontal: 12,
    borderRadius: 24,
    backgroundColor: '#17211C',
  },
  camera: {
    flex: 1,
  },
  cameraChargement: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: '#17211C',
  },
  cameraChargementTexte: {
    color: COLORS.muted,
    fontSize: 13,
  },
  commandes: {
    minHeight: 94,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  boutonSecondaire: {
    minWidth: 92,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
  },
  boutonSecondaireTexte: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  boutonPhoto: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  boutonDesactive: {
    opacity: 0.5,
  },
  obturateur: {
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.accent,
    borderRadius: 27,
  },
  obturateurCentre: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.accent,
  },
  boutonPhotoTexte: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
  },
  indicateurCamera: {
    minWidth: 70,
    alignItems: 'flex-end',
  },
  indicateurCameraTexte: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  galerieEntete: {
    paddingHorizontal: 20,
    paddingTop: 2,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  galerieTitre: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },
  galerieCompteur: {
    marginLeft: 8,
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '700',
  },
  galerieAide: {
    marginLeft: 'auto',
    color: COLORS.muted,
    fontSize: 11,
  },
  galerie: {
    minHeight: 96,
    paddingHorizontal: 15,
    paddingBottom: 8,
    alignItems: 'center',
  },
  galerieVide: {
    paddingHorizontal: 5,
    color: COLORS.muted,
    fontSize: 13,
  },
  vignetteCadre: {
    width: 76,
    height: 76,
    marginHorizontal: 4,
    overflow: 'hidden',
    borderRadius: 14,
    backgroundColor: COLORS.surfaceRaised,
  },
  vignette: {
    width: '100%',
    height: '100%',
  },
});
