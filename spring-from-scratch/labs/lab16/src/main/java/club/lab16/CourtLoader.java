package club.lab16;

/** Fills the list of courts as soon as it is created. */
public class CourtLoader {

    public CourtLoader(CourtList courts) {
        courts.add("court 1");
        courts.add("court 2");
        System.out.println("courtLoader created: it adds 2 courts");
    }
}
