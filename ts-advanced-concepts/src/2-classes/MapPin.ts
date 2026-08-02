
type Pin = {
    latitude: number;
    longitude: number;
}

type MarkerStatus = "active" | "disabled" | "pinned";

class MapPin 
{
    private readonly latitude: number;
    private readonly longitude: number;
    private zoomLevel: number = 1;

    constructor(location?: Pin) {
        this.latitude = location?.latitude ?? 0;
        this.longitude = location?.longitude ?? 0;
    }

    get pin(): Pin {
        return {
            latitude: this.latitude,
            longitude: this.longitude
        };
    }

    get zoom(): number {
        return this.zoomLevel;
    }

    set zoom(level: number) {
        if (level < 1 || level > 20) {
            throw new Error("Zoom level must be between 1 and 20.");
        }
        this.zoomLevel = level;
    }
}


class MapMarker extends MapPin {
    private status: MarkerStatus = "active";

    constructor(location?: Pin, status?: MarkerStatus) {
        super(location);
        
        if (status) {
            this.status = status;
        }
    }

    get markerStatus(): MarkerStatus {
        return this.status;
    }

    set markerStatus(status: MarkerStatus) {
        this.status = status;
    }
}
const cali = new MapPin({ latitude: 37.7749, longitude: -122.4194 });
cali.zoom = 10;

console.log(cali.pin.latitude, cali.pin.longitude, cali.zoom); // Output: 37.7749, -122.4194, 10