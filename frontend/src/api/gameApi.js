import axiosInstance from "../../api/axiosInstance";
export const saveGame = async (gameData) => {
    const token = localStorage.getItem("token");
    if (!token) {
        console.log("No Token Found");
        return;
    }
    const response = await axiosInstance.post(
        "/api/game/save",
        gameData, {
            headers: {
                Authorization: `Bearer ${token}`
            }
    }
    );
    return response.data;
};

export const loadGame = async () => {
    const token = localStorage.getItem("token");
    const response = await axiosInstance.get(
        "/api/game/load",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};