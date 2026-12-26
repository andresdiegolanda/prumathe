package club.lab57;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FeeRepository extends JpaRepository<Fee, Integer> {

    Optional<Fee> findByIdAndPaidFalse(int id);

    List<Fee> findByPaidFalseOrderById();
}
