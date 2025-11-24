class Phone {
    #password;
    batteryLevel = 100;
    constructor(brand, model, password) {
        this.brand = brand;
        this.model = model;
        this.#password = password;
    }
    makeCall(number) {
        this.batteryLevel -= 5;
        return `Calling ${number}`
    }
    charge() {
        this.batteryLevel = 100;
        return 'Phone fully charged';
    }
    unlock(password) {
        if(this.#password === password) {
            return true
        }
        return false;
    }
}

class iPhone extends Phone {
    batteryLevel = 100;
    constructor(model, password, numberOfCameras) {
        super('Apple', model, password);
        this.numberOfCameras = numberOfCameras;
    }
    makeCall(number) {
        return `Calling ${number} using FaceTime audio`
    }
    faceTime(name) {
        batteryLevel -= 10;
        returns `Facetiming ${name}`
    }
}

// TEST YOUR CODE HERE

// DO NOT REMOVE
module.exports = { Phone, iPhone };
