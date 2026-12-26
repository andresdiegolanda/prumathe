package club.lab48;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

/** The data layer. Spring Data takes the query from the name of the method. */
public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByCourt(int court);
}
