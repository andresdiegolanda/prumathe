package club.lab13;

/** A court of the club. It says when it is created and when it is initialized. */
public class Court {

    private final String name;

    public Court(String name) {
        this.name = name;
        System.out.println(name + ": constructor");
    }

    public void open() {
        System.out.println(name + ": init");
    }
}
