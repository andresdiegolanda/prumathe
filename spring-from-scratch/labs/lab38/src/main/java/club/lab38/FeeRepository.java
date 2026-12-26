package club.lab38;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

/** An interface, and nothing else: no class of the club implements it. */
public interface FeeRepository extends JpaRepository<Fee, Long> {

    // These three have no query: Spring Data takes it from the name.
    List<Fee> findByMemberId(long memberId);

    List<Fee> findByMemberIdAndPaidFalse(long memberId);

    List<Fee> findByAmountLessThanOrderByAmountDesc(int amount);

    // This one brings its query, so its name is free. It returns the ids of the members.
    @Query("select f.memberId from Fee f where f.paid = false group by f.memberId having sum(f.amount) > ?1")
    List<Long> debtorsOver(long amount);
}
