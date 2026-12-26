package club.lab50;

/** An account, as the club stores it: password is the stored text, with its prefix. */
public record Account(String username, String password, String role) {
}
