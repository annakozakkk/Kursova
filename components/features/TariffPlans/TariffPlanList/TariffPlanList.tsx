import styles from "./TariffPlanList.module.scss";

interface TariffPlan {
  id: number;
  name: string;
  type: string;
  price: string;
  durationDays: number;
}

interface TariffPlanListProps {
  tariffPlans: TariffPlan[];
  getTypeLabel: (type: string) => string;
}

const TariffPlanList = ({ tariffPlans, getTypeLabel }: TariffPlanListProps) => {
  return (
    <div className={styles.tariffPlansList}>
      <h2 className={styles.title}>Список тарифних планів</h2>
      {tariffPlans.length === 0 ? (
        <p className={styles.empty}>Тарифні плани відсутні</p>
      ) : (
        <div className={styles.tariffPlansGrid}>
          {tariffPlans.map((plan) => (
            <div key={plan.id} className={styles.tariffPlanCard}>
              <h3 className={styles.name}>{plan.name}</h3>
              <div className={styles.info}>
                <p>
                  <span className={styles.label}>Тип:</span>{" "}
                  {getTypeLabel(plan.type)}
                </p>
                <p>
                  <span className="font-medium">Ціна:</span> {plan.price} грн
                </p>
                <p>
                  <span className="font-medium">Тривалість:</span>{" "}
                  {plan.durationDays} днів
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TariffPlanList;
