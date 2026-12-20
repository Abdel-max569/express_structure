// Middleware d'erreur Express : le paramètre "err" en premier le distingue.
const errorMiddleware = (err, req, res, next) => {
    // Affiche l'erreur dans le terminal pour faciliter le débogage.
    // console.error(err);

    // Si la réponse a déjà commencé, laisse Express gérer l'erreur.
    if (res.headersSent) {
        return next(err);
    }

    // Réponse générique pour ne pas exposer les détails internes.
    res.status(500).json({ message: 'Internal Server Error' });
};

// Permet d'importer ce middleware dans le fichier principal.
export default errorMiddleware;