package club.lab50;

import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Component;

/** The accounts of the club. In a real application they would be the rows of a table. */
@Component
public class Accounts {

    private final List<Account> accounts = List.of(
            new Account("ana", "{bcrypt}$2a$10$.RMYXyvYCg/uCogmolEYneHMxoxz4dtbTC8BKVtWQfVfMc70PerXe", "MEMBER"),
            new Account("bruno", "{noop}club", "TREASURER")); // an old account, never hashed

    public Optional<Account> find(String username) {
        return accounts.stream().filter(account -> account.username().equals(username)).findFirst();
    }
}
