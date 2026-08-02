import { useState, useMemo } from "react";

const URLS = {
    SESSION: "/api/session",
    USER: "/api/user",
    THINGS: "/api/things",
    THING: (id) => `/api/things/${id}`,
    DONES: (id) => `/api/things/${id}/done`,
    DONE: (id, doneId) => `/api/things/${id}/done/${doneId}`,
}

const get = (url) => fetch(url);
const post = (url, data = nul) => fetch(url, {method: "POST", body: JSON.stringify(data)});
const remove = (url) => fetch(url, {method: "DELETE"});

export function useAPI() {
    const [isAuthorized, setAuthorized] = useState(false);
    const [isLoading, setLoading] = useState(false);

    const API = useMemo(() => {
        const auth = () => setAuthorized(true);
        const unauth = () => setAuthorized(false);

        const wrap = (promise) => {
            setLoading(true);
            return(
                promise
                .then((res) => {
                    if (!res.ok) {
                        throw new Error("Unauthorized");
                    }

                    return res.json();
                })
                .catch((e) => {
                    unauth();
                    throw e;
                })
                .finally(() => setLoading(false))
            )
        };

        // user api
        const getUser = () => wrap(get(URLS.USER)).then(auth);
        const login = (data) => wrap(post(URLS.SESSION, data)).then(auth);
        const signup = (data) => wrap(post(URLS.USER, data)).then(auth);
        const logout = () => wrap(remove(URLS.SESSION)).then(unauth);
        
        // thing api
        const loadThings = () => wrap(get(URLS.THINGS));
        const loadThing = (id) => wrap(get(URLS.THING(id)));
        const addThing = (data) => wrap(post(URLS.THINGS, data));
        const removeThing = (id) => wrap(remove(URLS.THING(id)));
        const doThing = (id) => wrap(post(URLS.DONES(id)));
        const undoThing = (id, doneId) = wrap(remove(URLS.DONE(id, doneId)));

        return {
            getUser,
            login,
            signup,
            logout,
            loadThing,
            loadThings,
            removeThing,
            doThing,
            undoThing,
        }
    }, []);

    return { isAuthorized, isLoading, API};
}