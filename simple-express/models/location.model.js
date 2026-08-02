import {v4 as uuid} from 'uuid';

export class Location {
    constructor(lat, lng, userId) {
        this.id = uuid();
        this.lat = lat;
        this.lng = lng;
        this.userId = userId;
    }

    toJSON() {
        return {
            id: this.id,
            lat: this.lat,
            lng: this.lng,
            userId: this.userId
        }
    }
}

Location.find = function (query) {};
Location.update = function(query, updates) {};
Location.remove = function(query) {};
Location.prototype.save = function() {};