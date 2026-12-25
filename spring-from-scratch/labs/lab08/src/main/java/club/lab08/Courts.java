package club.lab08;

import org.springframework.beans.factory.annotation.Value;

/** The club has 3 courts and is building another one. */
public class Courts {

    /** environment[...] gives a text, and + joins texts. */
    @Value("#{environment['club.courts'] + 1}")
    String withText;

    /** ${} writes a 3 inside the expression, and there 3 is a number. */
    @Value("#{${club.courts} + 1}")
    String withNumber;
}
