package club.lab50;

import org.springframework.context.annotation.Profile;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Component;

/** Finds the users in the accounts of the club. It compares nothing: it hands over what is stored. */
@Component
@Profile("accounts")
public class AccountUserDetailsService implements UserDetailsService {

    private final Accounts accounts;

    public AccountUserDetailsService(Accounts accounts) {
        this.accounts = accounts;
    }

    @Override
    public UserDetails loadUserByUsername(String username) {
        Account account = accounts.find(username)
                .orElseThrow(() -> new UsernameNotFoundException("No account for " + username));

        return User.withUsername(account.username())
                .password(account.password())
                .roles(account.role())
                .build();
    }
}
