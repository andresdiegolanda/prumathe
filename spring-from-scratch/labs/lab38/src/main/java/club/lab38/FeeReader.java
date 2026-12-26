package club.lab38;

import java.util.List;
import org.springframework.data.repository.Repository;

/** The same fees, only to be read. Repository has no methods: this one has what is written here. */
public interface FeeReader extends Repository<Fee, Long> {

    List<Fee> findAll();
}
