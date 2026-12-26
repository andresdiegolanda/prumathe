package club.lab38;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

/** An interface, and nothing else: no class of the club implements it. */
public interface FeeRepository extends JpaRepository<Fee, Long> {

    // These three have no query: Spring Data takes it from the name.
    List<Fee> findByMember(String member);

    List<Fee> findByMemberAndPaidFalse(String member);

    List<Fee> findByAmountGreaterThanOrderByAmountDesc(int amount);

    // This one brings its query, so its name is free.
    @Query("select f.member from Fee f where f.paid = false group by f.member having sum(f.amount) > ?1")
    List<String> debtorsOver(long amount);
}
