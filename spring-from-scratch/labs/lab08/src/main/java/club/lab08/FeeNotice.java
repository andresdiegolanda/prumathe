package club.lab08;

import org.springframework.beans.factory.annotation.Value;

/** What the club tells its members. The numbers come from the bean feeTable. */
public class FeeNotice {

    /** Calls getMonthly() on the bean that is called feeTable. */
    @Value("#{feeTable.monthly}")
    int monthly;

    @Value("#{feeTable.monthly * 12}")
    int yearly;

    /** A method of the bean, with an argument. */
    @Value("#{feeTable.withDiscount(10)}")
    int discounted;
}
