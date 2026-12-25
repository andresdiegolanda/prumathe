package club.lab12;

/** The lights of the courts. Imagine that this class comes in a library: you cannot annotate it. */
public class CourtLights {

    private boolean on;

    public void turnOn() {
        on = true;
        System.out.println("turnOn(): lights on");
    }

    public void turnOff() {
        on = false;
        System.out.println("turnOff(): lights off");
    }

    public boolean areOn() {
        return on;
    }
}
