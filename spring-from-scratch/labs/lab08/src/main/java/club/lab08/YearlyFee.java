package club.lab08;

import org.springframework.beans.factory.annotation.Value;

/** The same calculation, written in the file and written in an expression. */
public class YearlyFee {

    /** Looks up the property: its text arrives as it is. */
    @Value("${club.fee.yearly}")
    String found;

    /** Evaluates the expression: its result arrives. */
    @Value("#{20 * 12}")
    String evaluated;

    /** First ${} puts the text of the property there; then #{} evaluates what was left. */
    @Value("#{${club.fee.yearly}}")
    String both;
}
