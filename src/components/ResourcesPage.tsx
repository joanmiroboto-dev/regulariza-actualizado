import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowLeft, PlayCircle, MapPin, ExternalLink, Key, MousePointerClick, UploadCloud, CheckCircle2, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ResourcesPageProps {
  onBack: () => void;
}

const ResourcesPage = ({ onBack }: ResourcesPageProps) => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="w-full max-w-2xl mx-auto space-y-6">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('common.back', 'Volver')}
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h1 className="text-2xl md:text-3xl font-bold font-heading text-foreground">
            {t('resources.title')}
          </h1>
          <p className="text-muted-foreground">{t('resources.description')}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="wizard-card space-y-4"
        >
          <div className="flex items-center gap-2">
            <PlayCircle className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">
              {t('resources.videoTitle')}
            </h2>
          </div>

          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-muted shadow-lg">
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube-nocookie.com/embed/LDsOYJCwGsc"
              title={t('resources.videoTitle')}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {t('resources.videoDescription')}
          </p>
        </motion.div>

        {/* Guía Mercurio */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="wizard-card space-y-6"
        >
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-foreground">{t('resources.tutorial.title')}</h2>
            <p className="text-sm text-muted-foreground">{t('resources.tutorial.subtitle')}</p>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            {[
              { key: 'step1', icon: Key },
              { key: 'step2', icon: MousePointerClick },
              { key: 'step3', icon: UploadCloud },
              { key: 'step4', icon: CheckCircle2 }
            ].map((step, idx) => (
              <div key={step.key} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <step.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-card/50 shadow-sm">
                  <h3 className="font-bold text-foreground text-sm">{t(`resources.tutorial.${step.key}.title`)}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{t(`resources.tutorial.${step.key}.desc`)}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Apoyo en Valencia */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="wizard-card space-y-4"
        >
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-foreground">{t('resources.valencia.title')}</h2>
            <p className="text-sm text-muted-foreground">{t('resources.valencia.subtitle')}</p>
          </div>
          
          <div className="grid gap-3 sm:grid-cols-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((num) => {
              const nameKey = `resources.valencia.ngo${num}.name`;
              const addressKey = `resources.valencia.ngo${num}.address`;
              const phoneKey = `resources.valencia.ngo${num}.phone`;
              
              const address = t(addressKey);
              const phone = t(phoneKey);
              
              return (
              <div key={num} className="p-4 rounded-xl border border-border bg-card hover:border-primary/20 transition-all flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="font-semibold text-xs text-foreground uppercase tracking-wider">{t(nameKey)}</h3>
                  {address !== addressKey && (
                    <p className="text-[11px] text-muted-foreground leading-tight">{address}</p>
                  )}
                  {phone !== phoneKey && (
                    <p className="text-[11px] text-muted-foreground leading-tight">{phone}</p>
                  )}
                </div>
                <a
                  href={t(`resources.valencia.ngo${num}.url`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all text-xs font-medium"
                >
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5" />
                    <span>{t('common.visit_web', 'Visitar Web')}</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="wizard-card space-y-4"
        >
          <h2 className="text-lg font-semibold text-foreground border-b pb-2">
            {t('resources.officialLinksTitle', 'Enlaces Oficiales')}
          </h2>
          <div className="grid gap-3">
            {[
              { key: 'mercurio', url: 'https://mercurio.delegaciondelgobierno.gob.es/mercurio/' },
              { key: 'citaPrevia', url: 'https://sede.administracionespublicas.gob.es/icpplus/' },
              { key: 'portalInclusion', url: 'https://inclusion.gob.es/' }
            ].map((link) => (
              <a
                key={link.key}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-all group"
              >
                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {t(`resources.links.${link.key}`)}
                </span>
                <ArrowLeft className="w-4 h-4 rotate-180 text-muted-foreground" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Button onClick={onBack} variant="outline" className="w-full">
            {t('common.back', 'Volver')}
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default ResourcesPage;
