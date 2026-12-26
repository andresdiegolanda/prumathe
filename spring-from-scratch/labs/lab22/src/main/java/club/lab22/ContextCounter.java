package club.lab22;

/** A bean that announces each context: its field is static, so the count goes on in the whole run. */
class ContextCounter {

    private static int started;

    ContextCounter() {
        started++;
        System.out.println("Context " + started + " starts");
    }
}
